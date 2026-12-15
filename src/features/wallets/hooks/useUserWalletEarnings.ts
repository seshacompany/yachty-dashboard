import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getUserWalletEarnings } from "../services/wallets.service";

export function useUserWalletEarnings(userId: string, page = 1) {
  return useQuery({
    queryKey: ["user-wallet-earnings", userId, page],
    queryFn: () => getUserWalletEarnings(userId, page),
    enabled: Boolean(userId),
    placeholderData: keepPreviousData,
  });
}
