import { useQuery } from "@tanstack/react-query";
import { getUserWallets } from "../services/wallets.service";

export function useUserWallets(userId: string) {
  return useQuery({
    queryKey: ["user-wallets", userId],
    queryFn: () => getUserWallets(userId),
    enabled: Boolean(userId),
  });
}
