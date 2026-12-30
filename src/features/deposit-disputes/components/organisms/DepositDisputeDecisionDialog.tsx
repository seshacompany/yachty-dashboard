import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { Textarea } from "@/shared/ui/textarea";
import { DISPUTE_DECISION_CONFIG } from "../../data/depositDisputes.constants";
import { useDepositDisputeDecision } from "../../hooks/useDepositDisputeDecision";
import type { DepositDispute, DisputeDecision } from "../../types/depositDisputes.types";

type Props = { dispute: DepositDispute | null; open: boolean; onOpenChange: (open: boolean) => void };

export function DepositDisputeDecisionDialog({ dispute, open, onOpenChange }: Props) {
  const [decision, setDecision] = useState<DisputeDecision>("full_refund");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const { mutate, isPending } = useDepositDisputeDecision();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dispute || isPending) return;
    if (!reason.trim()) return setError("يرجى إدخال مبرر القرار قبل الإرسال");
    setError("");
    mutate({ id: dispute.id, payload: { decision, decision_reason: reason.trim() } }, {
      onSuccess: () => { setReason(""); onOpenChange(false); },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-lg bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl border border-sidebar/20 dark:border-white/10">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">اتخاذ قرار في النزاع</DialogTitle>
          <DialogDescription>اختر القرار النهائي وأدخل مبرر القرار لإغلاق النزاع.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            {(["full_refund", "no_refund"] as const).map((key) => (
              <label key={key} className="flex items-start gap-3 rounded-xl border border-border p-3 cursor-pointer hover:bg-muted/30">
                <input type="radio" name="dispute_decision" checked={decision === key} onChange={() => setDecision(key)} className="mt-1" />
                <div>
                  <span className="block text-sm font-semibold">{DISPUTE_DECISION_CONFIG[key].label}</span>
                  <span className="block text-xs text-muted-foreground">{DISPUTE_DECISION_CONFIG[key].desc}</span>
                </div>
              </label>
            ))}
          </div>
          <div className="space-y-1.5">
            <Textarea value={reason} onChange={(e) => { setReason(e.target.value); if (error) setError(""); }} placeholder="اكتب مبرر القرار هنا (إلزامي)..." rows={3} />
            {error ? <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p> : null}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isPending}>إلغاء</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "جاري الحفظ..." : "تأكيد القرار"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
