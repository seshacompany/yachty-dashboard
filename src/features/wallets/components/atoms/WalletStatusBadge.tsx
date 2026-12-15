import { cn } from "@/lib/utils";
import { WALLET_STATUS_STYLES } from "../../data/wallets.constants";

type WalletStatusBadgeProps = { status: string };

export function WalletStatusBadge({ status }: WalletStatusBadgeProps) {
  const config = WALLET_STATUS_STYLES[status] ?? {
    label: status || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", config.className)}>
      {config.label}
    </span>
  );
}
