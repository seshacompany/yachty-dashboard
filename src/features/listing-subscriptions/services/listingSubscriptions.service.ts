import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  ListingSubscriptionDetailsResponse,
  ListingSubscriptionsQueryParams,
  ListingSubscriptionsResponse,
} from "../types/listingSubscriptions.types";

const BASE_PATH = "/admin/listing-subscriptions";

export async function getListingSubscriptions(
  params: ListingSubscriptionsQueryParams,
): Promise<ListingSubscriptionsResponse> {
  const { data } = await Axios.get<ListingSubscriptionsResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getListingSubscriptionById(
  id: string,
): Promise<ListingSubscriptionDetailsResponse> {
  const { data } = await Axios.get<ListingSubscriptionDetailsResponse>(
    `${BASE_PATH}/${id}`,
  );
  return data;
}
