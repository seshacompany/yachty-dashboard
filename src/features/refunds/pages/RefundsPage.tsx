import { RefundsFilterBar } from "../components/molecules/RefundsFilterBar";
import { RefundsTable } from "../components/organisms/RefundsTable";
import { useRefunds } from "../hooks/useRefunds";
import { useRefundsFilters } from "../hooks/useRefundsFilters";

export default function RefundsPage() {
  const { queryParams, setPage } = useRefundsFilters();
  const { data, isLoading, isError, error, isFetching, refetch } = useRefunds(queryParams);
  const refunds = data?.data || [];
  const meta = data?.meta;

  return (
    <div dir="rtl" className="flex flex-col gap-6 w-full pb-8">
      <RefundsFilterBar totalCount={meta?.total} />
      <RefundsTable
        refunds={refunds}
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

