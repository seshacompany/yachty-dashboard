import { Loader2, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/ui/dialog";

type AdminDecisionModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  summaryCard?: ReactNode;
  isPending: boolean;
  canSubmit: boolean;
  onSubmit: (e: React.FormEvent) => void;
  children: ReactNode;
};

export function AdminDecisionModal({
  open,
  onOpenChange,
  title,
  description,
  summaryCard,
  isPending,
  canSubmit,
  onSubmit,
  children,
}: AdminDecisionModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-md bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/20 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2 text-primary">
            <ShieldAlert className="size-5 text-primary" aria-hidden />
            <DialogTitle className="text-xl font-bold text-sidebar dark:text-white">{title}</DialogTitle>
          </div>
          <DialogDescription className="sr-only">{description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="flex flex-col gap-5 pt-2">
          {summaryCard}
          {children}
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isPending} className="px-5 py-2 cursor-pointer">
              إلغاء
            </Button>
            <Button type="submit" disabled={isPending || !canSubmit} className="bg-primary hover:bg-primary/90 text-white px-5 py-2 flex items-center gap-2 cursor-pointer">
              {isPending && <Loader2 className="size-4 animate-spin" />}
              <span>{isPending ? "جاري الحفظ..." : "تأكيد القرار"}</span>
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
