import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getOrders } from "../services/orders.service";
import type { OrdersQueryParams } from "../types/orders.types";

export const ordersQueryKeys = {
  all: ["admin-orders"] as const,
  lists: () => [...ordersQueryKeys.all, "list"] as const,
  list: (params: OrdersQueryParams) =>
    [...ordersQueryKeys.lists(), params] as const,
  details: () => [...ordersQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...ordersQueryKeys.details(), id] as const,
};

export function useOrders(params: OrdersQueryParams) {
  return useQuery({
    queryKey: ordersQueryKeys.list(params),
    queryFn: () => getOrders(params),
    placeholderData: keepPreviousData,
  });
}
