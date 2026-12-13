import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  OrderDetailsResponse,
  OrdersQueryParams,
  OrdersResponse,
} from "../types/orders.types";

const BASE_PATH = "/admin/orders";

export async function getOrders(
  params: OrdersQueryParams,
): Promise<OrdersResponse> {
  const { data } = await Axios.get<OrdersResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getOrderById(id: string): Promise<OrderDetailsResponse> {
  const { data } = await Axios.get<OrderDetailsResponse>(`${BASE_PATH}/${id}`);
  return data;
}
