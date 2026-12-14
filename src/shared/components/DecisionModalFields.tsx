import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";

type DecisionOption = { value: string; label: string };

type DecisionModalFieldsProps = {
  selectLabel: string;
  selectedStatus: string;
  options: readonly DecisionOption[];
  isPending: boolean;
  onStatusChange: (value: string) => void;
  requiresReason?: boolean;
  reasonId?: string;
  reasonLabel?: string;
  reasonPlaceholder?: string;
  reasonValue?: string;
  reasonError?: string | null;
  onReasonChange?: (value: string) => void;
};

export function DecisionModalFields({
  selectLabel,
  selectedStatus,
  options,
  isPending,
  onStatusChange,
  requiresReason = false,
  reasonId = "decision-reason",
  reasonLabel = "السبب",
  reasonPlaceholder = "اكتب السبب...",
  reasonValue = "",
  reasonError,
  onReasonChange,
}: DecisionModalFieldsProps) {
  return (
    <>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-sidebar dark:text-white">
          {selectLabel} <span className="text-destructive">*</span>
        </label>
        <Select value={selectedStatus} onValueChange={onStatusChange} disabled={isPending}>
          <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/30 dark:border-white/20">
            <SelectValue placeholder="اختر القرار..." />
          </SelectTrigger>
          <SelectContent dir="rtl" className="bg-popover dark:bg-card-dark text-sidebar dark:text-white">
            {options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {requiresReason && (
        <div className="flex flex-col gap-2">
          <label htmlFor={reasonId} className="text-sm font-medium text-sidebar dark:text-white">
            {reasonLabel} <span className="text-destructive">*</span>
          </label>
          <textarea
            id={reasonId}
            rows={3}
            value={reasonValue}
            onChange={(e) => onReasonChange?.(e.target.value)}
            placeholder={reasonPlaceholder}
            disabled={isPending}
            className="w-full rounded-lg border border-sidebar/30 dark:border-white/20 bg-white dark:bg-card-dark p-3 text-sm text-sidebar dark:text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {reasonError && <p className="text-xs text-destructive font-medium">{reasonError}</p>}
        </div>
      )}
    </>
  );
}
