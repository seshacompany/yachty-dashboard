import { DepositDisputesFilterBar } from "../components/molecules/DepositDisputesFilterBar";
import { DepositDisputesTable } from "../components/organisms/DepositDisputesTable";
import { useDepositDisputes } from "../hooks/useDepositDisputes";
import { useDepositDisputesFilters } from "../hooks/useDepositDisputesFilters";

export default function DepositDisputesPage() {
  const { queryParams, setPage } = useDepositDisputesFilters();
  const { data, isLoading, isError, error, isFetching, refetch } = useDepositDisputes(queryParams);
  const disputes = data?.data || [];
  const meta = data?.meta;

  return (
    <div dir="rtl" className="flex flex-col gap-6 w-full pb-8">
      <DepositDisputesFilterBar totalCount={meta?.total} />
      <DepositDisputesTable
        disputes={disputes}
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
