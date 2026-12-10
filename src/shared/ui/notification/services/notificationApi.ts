import { Axios } from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  GetNotificationsParams,
  NotificationMutationResponse,
  NotificationsData,
} from "../types";

export const notificationApi = {
  getNotifications: async (
    params: GetNotificationsParams = {},
  ): Promise<NotificationsData> => {
    const response = await Axios.get<{ data: NotificationsData }>(
      "/notifications",
      {
        params: cleanQueryParams(params),
      },
    );
    return response.data.data;
  },

  readAll: async (): Promise<NotificationMutationResponse> => {
    const response = await Axios.patch<NotificationMutationResponse>(
      "/notifications/read-all",
    );
    return response.data;
  },

  clearAll: async (): Promise<NotificationMutationResponse> => {
    const response = await Axios.delete<NotificationMutationResponse>(
      "/notifications",
    );
    return response.data;
  },

  readOne: async (id: string): Promise<NotificationMutationResponse> => {
    const response = await Axios.patch<NotificationMutationResponse>(
      `/notifications/${id}/read`,
    );
    return response.data;
  },

  deleteOne: async (id: string): Promise<NotificationMutationResponse> => {
    const response = await Axios.delete<NotificationMutationResponse>(
      `/notifications/${id}`,
    );
    return response.data;
  },
};
