import { Axios } from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  ReviewActionResponse,
  ReviewItem,
  ReviewsData,
  ReviewsQueryParams,
  UpdateReviewPayload,
} from "../types";

export const getPlatformReviews = async (
  params: ReviewsQueryParams = {},
): Promise<ReviewsData> => {
  const response = await Axios.get<{ data: ReviewsData }>(
    "/admin/platform-reviews",
    {
      params: cleanQueryParams(params),
    },
  );
  return response.data.data;
};

export const getPlatformReviewById = async (
  id: string,
): Promise<ReviewItem> => {
  const response = await Axios.get<{ data: ReviewItem }>(
    `/admin/platform-reviews/${id}`,
  );
  return response.data.data;
};

export const updatePlatformReview = async (
  id: string,
  payload: UpdateReviewPayload,
): Promise<ReviewActionResponse> => {
  const response = await Axios.patch<ReviewActionResponse>(
    `/admin/platform-reviews/${id}`,
    payload,
  );
  return response.data;
};

export const deletePlatformReview = async (
  id: string,
): Promise<ReviewActionResponse> => {
  const response = await Axios.delete<ReviewActionResponse>(
    `/admin/platform-reviews/${id}`,
  );
  return response.data;
};
