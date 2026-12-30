import { SecurityDepositsFilterBar } from "../components/molecules/SecurityDepositsFilterBar";
import { SecurityDepositsTable } from "../components/organisms/SecurityDepositsTable";
import { useSecurityDeposits } from "../hooks/useSecurityDeposits";
import { useSecurityDepositsFilters } from "../hooks/useSecurityDepositsFilters";

export default function SecurityDepositsPage() {
  const { queryParams, setPage } = useSecurityDepositsFilters();
  const { data, isLoading, isError, error, isFetching, refetch } = useSecurityDeposits(queryParams);
  const deposits = data?.data || [];
  const meta = data?.meta;

  return (
    <div dir="rtl" className="flex flex-col gap-6 w-full pb-8">
      <SecurityDepositsFilterBar totalCount={meta?.total} />
      <SecurityDepositsTable
        deposits={deposits}
        meta={meta}
        isLoading={isLoading}
        isError={isError}
        error={error}
        isFetching={isFetching}
        onRetry={() => refetch()}
        onPageChange={setPage}
      />
    </div>
  );
}
