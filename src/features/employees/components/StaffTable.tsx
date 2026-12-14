import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { headers } from "../data/tableData";
import { useUpdateStaffStatus } from "../hooks/useUpdateStaffStatus";
import type { StaffItem, StaffStatus } from "../types/staff.types";
import { DeleteStaffDialog } from "./DeleteStaffDialog";
import { StaffTableRow } from "./molecules/StaffTableRow";
import { StaffDetailsDialog } from "./StaffDetailsDialog";
import { StaffSkeleton } from "./StaffSkeleton";
import { UpdateStaffDialog } from "./UpdateStaffDialog";

interface StaffTableProps {
  data: StaffItem[];
  isLoading?: boolean;
  emptyMessage?: string;
}

export function StaffTable({ data, isLoading = false, emptyMessage = "لا يوجد موظفون متاحون حالياً" }: StaffTableProps) {
  const [viewItem, setViewItem] = useState<StaffItem | null>(null);
  const [editItem, setEditItem] = useState<StaffItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<StaffItem | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const { mutateAsync: updateStatus } = useUpdateStaffStatus();

  const handleToggleStatus = async (staff: StaffItem) => {
    if (togglingId) return;
    const next: StaffStatus = staff.status === "approved" ? "suspended" : "approved";
    setTogglingId(staff.id);
    try { await updateStatus({ id: staff.id, status: next }); } catch { /* handled in hook */ } finally { setTogglingId(null); }
  };

  return (
    <>
      <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
        <Table>
          <TableHeader className="bg-primary/50">
            <TableRow>
              {headers.map(({ label }, i) => <TableHead key={i} className="p-3 py-4 text-center font-semibold text-sidebar dark:text-white/90 text-sm">{label}</TableHead>)}
            </TableRow>
          </TableHeader>
          {isLoading ? <StaffSkeleton rows={6} /> : data.length === 0 ? (
            <TableBody><TableRow><TableCell colSpan={headers.length} className="p-8 text-center text-sidebar/70 dark:text-white/60 font-medium">{emptyMessage}</TableCell></TableRow></TableBody>
          ) : (
            <TableBody>
              {data.map((s) => (
                <StaffTableRow key={s.id} staff={s} isRowToggling={togglingId === s.id} isAnyToggling={Boolean(togglingId)} onToggleStatus={handleToggleStatus} onView={setViewItem} onEdit={setEditItem} onDelete={setDeleteItem} />
              ))}
            </TableBody>
          )}
        </Table>
      </div>
      <StaffDetailsDialog staff={viewItem} open={Boolean(viewItem)} onOpenChange={(o) => !o && setViewItem(null)} />
      <UpdateStaffDialog staff={editItem} open={Boolean(editItem)} onOpenChange={(o) => !o && setEditItem(null)} />
      <DeleteStaffDialog staff={deleteItem} open={Boolean(deleteItem)} onOpenChange={(o) => !o && setDeleteItem(null)} />
    </>
  );
}
