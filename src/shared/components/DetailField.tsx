import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type DetailFieldProps = {
  label: string;
  value: ReactNode;
  mono?: boolean;
  ltr?: boolean;
  className?: string;
  valueClassName?: string;
};

export function DetailField({
  label,
  value,
  mono = false,
  ltr = false,
  className,
  valueClassName,
}: DetailFieldProps) {
  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <span className="text-muted-foreground text-xs">{label}</span>
      <span
        dir={ltr ? "ltr" : undefined}
        className={cn(
          "text-xs font-medium text-sidebar dark:text-white break-all",
          mono && "font-mono text-[11px]",
          valueClassName,
        )}
      >
        {value ?? "—"}
      </span>
    </div>
  );
}
