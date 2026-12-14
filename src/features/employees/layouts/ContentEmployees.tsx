import { useEffect } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import { StaffTable } from "../components/StaffTable";
import { useGetStaff } from "../hooks/useGetStaff";
import type { StaffStatus } from "../types/staff.types";

const STAFF_FILTER_KEYS = ["staff_name", "email", "jobTitle", "status"] as const;

interface ContentEmployeesProps {
  onTotalItemsChange?: (total: number) => void;
}

export function ContentEmployees({ onTotalItemsChange }: ContentEmployeesProps) {
  const { searchParams, setPage } = useUrlFilters(STAFF_FILTER_KEYS);
  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 20;

  const { data, isLoading, isError, error, refetch, isFetching } = useGetStaff({
    page,
    limit,
    staff_name: searchParams.get("staff_name") || undefined,
    email: searchParams.get("email") || undefined,
    jobTitle: searchParams.get("jobTitle") || undefined,
    status: (searchParams.get("status") as StaffStatus) || undefined,
  });

  useEffect(() => {
    if (onTotalItemsChange && data?.meta?.total !== undefined) {
      onTotalItemsChange(data.meta.total);
    }
  }, [onTotalItemsChange, data?.meta?.total]);

  if (isError) {
    return <TableErrorState error={error} fallbackMessage="تعذر تحميل بيانات الموظفين" isFetching={isFetching} onRetry={() => refetch()} />;
  }

  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <div className="w-full flex flex-col gap-6">
      <StaffTable data={data?.data ?? []} isLoading={isLoading} emptyMessage="لا يوجد موظفون يطابقون خيارات البحث الحالية" />
      {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={page} onPageChange={setPage} />}
    </div>
  );
}
