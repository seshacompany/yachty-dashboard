import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  UserWallet,
  UserWalletEarningsResponse,
  UserWalletsResponse,
} from "../types/wallets.types";

export async function getUserWallets(userId: string): Promise<UserWallet[]> {
  const { data } = await Axios.get<UserWalletsResponse>(`/admin/wallets/${userId}`);
  const wallets = data?.data?.wallets ?? [];
  return wallets.map((w) => ({ ...w, id: w.wallet_id }));
}

export async function getUserWalletEarnings(
  userId: string,
  page = 1,
): Promise<UserWalletEarningsResponse> {
  const { data } = await Axios.get<UserWalletEarningsResponse>(
    `/admin/wallets/${userId}/earnings`,
    { params: cleanQueryParams({ page, limit: 20 }) },
  );
  return data;
}
