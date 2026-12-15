import { Calendar } from "lucide-react";
import { DialogStateView } from "@/shared/components/DialogStateView";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useBookingDetails } from "../../hooks/useBookingDetails";
import { BookingPartiesSection } from "../molecules/BookingPartiesSection";
import { BookingPaymentsSection } from "../molecules/BookingPaymentsSection";
import { BookingSummarySection } from "../molecules/BookingSummarySection";

type Props = { bookingId: string | null; open: boolean; onOpenChange: (open: boolean) => void };

export function BookingDetailsDialog({ bookingId, open, onOpenChange }: Props) {
  const { data, isLoading, isError, error, refetch, isFetching } = useBookingDetails(bookingId, open);
  const booking = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-4xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2"><Calendar className="size-5 text-primary" /><span>تفاصيل الحجز</span></DialogTitle>
          <DialogDescription className="sr-only">التفاصيل الكاملة للحجز والأطراف ومعاملات الدفع</DialogDescription>
        </DialogHeader>
        {isLoading || isError || !booking ? (
          <DialogStateView isLoading={isLoading} isError={isError || !booking} error={error} fallbackMessage="تعذر تحميل تفاصيل الحجز" isFetching={isFetching} onRetry={() => refetch()} />
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            <BookingSummarySection booking={booking} />
            <BookingPartiesSection booking={booking} />
            <BookingPaymentsSection payments={booking.payments ?? []} />
            <div className="flex justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
