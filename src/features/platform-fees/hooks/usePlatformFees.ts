import { useQuery } from "@tanstack/react-query";
import { getPlatformFees } from "../services/platformFees.service";

export const PLATFORM_FEE_QUERY_KEY = ["platform-fee"] as const;

export function usePlatformFees() {
  return useQuery({
    queryKey: PLATFORM_FEE_QUERY_KEY,
    queryFn: getPlatformFees,
  });
}
