import { useEffect, useState } from "react";
import type {
  WithdrawalDecisionStatus,
  WithdrawalRequest,
} from "../types/withdrawalRequests.types";
import { useWithdrawalDecision } from "./useWithdrawalDecision";

export function useWithdrawalDecisionForm(
  request: WithdrawalRequest | null,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const [selectedStatus, setSelectedStatus] = useState<
    WithdrawalDecisionStatus | ""
  >("");

  const decisionMutation = useWithdrawalDecision();

  useEffect(() => {
    if (!open || !request) return;
    if (request.status === "approved" || request.status === "rejected") {
      setSelectedStatus(request.status);
    } else {
      setSelectedStatus("approved");
    }
  }, [open, request]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!decisionMutation.isPending) {
      onOpenChange(nextOpen);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!request || !selectedStatus) return;

    decisionMutation.mutate(
      {
        id: request.id,
        payload: { status: selectedStatus },
      },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
      },
    );
  };

  return {
    selectedStatus,
    setSelectedStatus,
    isPending: decisionMutation.isPending,
    handleOpenChange,
    handleSubmit,
  };
}
