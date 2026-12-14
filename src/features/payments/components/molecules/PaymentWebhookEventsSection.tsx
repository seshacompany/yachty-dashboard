import { CheckCircle2, Webhook, XCircle } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { PaymentWebhookEvent } from "../../types/payments.types";

type Props = { events: PaymentWebhookEvent[] };

export function PaymentWebhookEventsSection({ events }: Props) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Webhook className="size-4" />
        <span>سجل أحداث بوابة الدفع (Webhook Events) ({events.length})</span>
      </div>

      {events.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-3">لا توجد أحداث مسجلة لهذه العملية</p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {events.map((ev) => (
            <div key={ev.id} className="p-3 rounded-lg bg-white dark:bg-card-dark border border-sidebar/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
              <DetailField label="نوع الحدث" value={ev.event_type || "—"} mono ltr valueClassName="font-semibold" />
              <DetailField label="معرّف الحدث" value={ev.provider_event_id || "—"} mono ltr />
              <DetailField
                label="التوثيق"
                value={
                  ev.verified ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold"><CheckCircle2 className="size-3.5" />موثّق</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-semibold"><XCircle className="size-3.5" />غير موثّق</span>
                  )
                }
              />
              <DetailField label="تاريخ المعالجة" value={ev.processed_at ? formatDateToDDMMYYYY(ev.processed_at) : "—"} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
