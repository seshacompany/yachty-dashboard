import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { UserIdSearchBar } from "../components/molecules/UserIdSearchBar";
import { WalletDetailsDialog } from "../components/organisms/WalletDetailsDialog";
import { WalletsTableRow } from "../components/organisms/WalletsTableRow";
import { WALLETS_TABLE_HEADERS } from "../data/wallets.constants";
import { useUserWallets } from "../hooks/useUserWallets";
import type { UserWallet } from "../types/wallets.types";

export function WalletsPage() {
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("userId")?.trim() ?? "";
  const { data, isLoading, isError, error, refetch, isFetching } = useUserWallets(userId);
  const [selectedWallet, setSelectedWallet] = useState<UserWallet | null>(null);

  return (
    <div dir="rtl" className="w-full flex flex-col gap-6">
      <h2 className="text-xl font-bold text-navy dark:text-coastal-white">محافظ العملاء (Wallets)</h2>
      <UserIdSearchBar />
      {!userId ? (
        <div className="rounded-2xl border border-sidebar/15 dark:border-white/10 bg-card p-10 text-center text-sm text-muted-foreground">
          أدخل معرّف العميل لعرض المحافظ
        </div>
      ) : isError ? (
        <TableErrorState error={error} fallbackMessage="تعذر تحميل محافظ العميل" isFetching={isFetching} onRetry={() => refetch()} />
      ) : (
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          <TableLayout<UserWallet> headers={WALLETS_TABLE_HEADERS} data={data ?? []} isLoading={isLoading} skeletonRows={4} emptyMessage="لا توجد محافظ مسجلة لهذا العميل">
            {(row, selected, setSelected) => (
              <WalletsTableRow key={row.id} wallet={row} selected={selected} setSelected={setSelected} onRowClick={setSelectedWallet} />
            )}
          </TableLayout>
        </div>
      )}
      <WalletDetailsDialog wallet={selectedWallet} open={Boolean(selectedWallet)} onOpenChange={(o) => !o && setSelectedWallet(null)} />
    </div>
  );
}
