import { useEffect, useState } from "react";
import type {
  PayoutDestination,
  PayoutDestinationDecisionStatus,
} from "../types/payoutDestinations.types";
import { usePayoutDestinationDecision } from "./usePayoutDestinationDecision";

export function usePayoutDestinationDecisionForm(
  destination: PayoutDestination | null,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const [selectedStatus, setSelectedStatus] = useState<
    PayoutDestinationDecisionStatus | ""
  >("");

  const decisionMutation = usePayoutDestinationDecision();

  useEffect(() => {
    if (!open || !destination) return;
    if (
      destination.verification_status === "verified" ||
      destination.verification_status === "rejected"
    ) {
      setSelectedStatus(destination.verification_status);
    } else {
      setSelectedStatus("verified");
    }
  }, [open, destination]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!decisionMutation.isPending) {
      onOpenChange(nextOpen);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || !selectedStatus) return;

    decisionMutation.mutate(
      {
        id: destination.id,
        payload: { verification_status: selectedStatus },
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
