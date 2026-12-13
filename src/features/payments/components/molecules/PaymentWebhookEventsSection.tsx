import { CheckCircle2, Webhook, XCircle } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import type { PaymentWebhookEvent } from "../../types/payments.types";

type PaymentWebhookEventsSectionProps = {
  events: PaymentWebhookEvent[];
};

export function PaymentWebhookEventsSection({
  events,
}: PaymentWebhookEventsSectionProps) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Webhook className="size-4" />
        <span>سجل أحداث بوابة الدفع (Webhook Events) ({events.length})</span>
      </div>

      {events.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-3">
          لا توجد أحداث مسجلة لهذه العملية
        </p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {events.map((event) => (
            <div
              key={event.id}
              className="p-3 rounded-lg bg-white dark:bg-card-dark border border-sidebar/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-4 gap-3 items-center text-xs"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground">نوع الحدث</span>
                <span
                  className="font-mono font-semibold text-sidebar dark:text-white break-all"
                  dir="ltr"
                >
                  {event.event_type || "—"}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground">معرّف الحدث (Event ID)</span>
                <span
                  className="font-mono text-[11px] text-muted-foreground break-all"
                  dir="ltr"
                >
                  {event.provider_event_id || "—"}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-muted-foreground">التوثيق</span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  {event.verified ? (
                    <>
                      <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-400">
                        موثّق
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="size-3.5 text-rose-600 dark:text-rose-400" />
                      <span className="text-rose-700 dark:text-rose-400">
                        غير موثّق
                      </span>
                    </>
                  )}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground">تاريخ المعالجة</span>
                <span className="font-medium text-sidebar dark:text-white">
                  {event.processed_at
                    ? formatDateToDDMMYYYY(event.processed_at)
                    : "—"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
