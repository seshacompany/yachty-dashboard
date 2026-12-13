import { useQuery } from "@tanstack/react-query";
import { getOrderById } from "../services/orders.service";
import { ordersQueryKeys } from "./useOrders";

export function useOrderDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: ordersQueryKeys.detail(id ?? ""),
    queryFn: () => getOrderById(id as string),
    enabled: Boolean(id && enabled),
  });
}
