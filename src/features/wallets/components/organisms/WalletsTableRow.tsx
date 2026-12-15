import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import type { UserWallet } from "../../types/wallets.types";
import { WalletStatusBadge } from "../atoms/WalletStatusBadge";

type Props = {
  wallet: UserWallet;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (wallet: UserWallet) => void;
};

export function WalletsTableRow({ wallet, selected, setSelected, onRowClick }: Props) {
  const isSelected = selected.includes(wallet.id);
  const b = wallet.breakdown;

  return (
    <tr onClick={() => onRowClick(wallet)} className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(wallet.id) ? p.filter((i) => i !== wallet.id) : [...p, wallet.id]))} />
      </td>
      <td className="p-3 py-5 text-center font-bold text-sm text-sidebar dark:text-white">{wallet.currency || "—"}</td>
      <td className="p-3 py-5 text-center font-bold text-sm text-emerald-700 dark:text-emerald-400">{b?.available_balance ?? "0.00"} {wallet.currency}</td>
      <td className="p-3 py-5 text-center text-sm font-medium text-sidebar dark:text-white">{b?.available_earnings ?? "0.00"} {wallet.currency}</td>
      <td className="p-3 py-5 text-center text-sm text-muted-foreground">{b?.pending_balance ?? "0.00"} {wallet.currency}</td>
      <td className="p-3 py-5 text-center text-sm text-amber-700 dark:text-amber-400">{b?.pending_withdrawals ?? "0.00"} {wallet.currency}</td>
      <td className="p-3 py-5 text-center text-sm text-sidebar dark:text-white">{b?.completed_payouts ?? "0.00"} {wallet.currency}</td>
      <td className="p-3 py-5 text-center"><WalletStatusBadge status={wallet.status} /></td>
    </tr>
  );
}
