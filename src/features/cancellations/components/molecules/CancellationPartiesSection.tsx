import { User } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import type { CancellationParty } from "../../types/cancellations.types";

type Props = { requester: CancellationParty | null; decider: CancellationParty | null };

function PartyCard({ title, party }: { title: string; party: CancellationParty | null }) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <User className="size-4" /><span>{title}</span>
      </div>
      <DetailField label="البريد الإلكتروني" value={party?.email || "—"} ltr />
      <DetailField label="رقم الهاتف" value={party?.phone || "—"} ltr />
      <DetailField label="الحالة" value={party?.status || "—"} />
    </div>
  );
}

export function CancellationPartiesSection({ requester, decider }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <PartyCard title="مقدم الطلب (Requester)" party={requester} />
      <PartyCard title="متخذ القرار (Decider)" party={decider} />
    </div>
  );
}
