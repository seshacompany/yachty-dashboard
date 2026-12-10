import { Axios } from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  MessagesQueryParams,
  SendMessagePayload,
  TicketActionResponse,
  TicketItem,
  TicketsData,
  UpdateStatusPayload,
} from "../types";

export const getTickets = async (
  params: MessagesQueryParams = {},
): Promise<TicketsData> => {
  const response = await Axios.get<{ data: TicketsData }>(
    "/admin/support-tickets",
    {
      params: cleanQueryParams(params),
    },
  );
  return response.data.data;
};

export const getTicketById = async (id: string): Promise<TicketItem> => {
  const response = await Axios.get<{ data: TicketItem }>(
    `/admin/support-tickets/${id}`,
  );
  return response.data.data;
};

export const updateTicketStatus = async (
  id: string,
  payload: UpdateStatusPayload,
): Promise<TicketActionResponse> => {
  const response = await Axios.patch<TicketActionResponse>(
    `/admin/support-tickets/${id}/status`,
    payload,
  );
  return response.data;
};

export const sendReplyMessage = async (
  id: string,
  payload: SendMessagePayload,
): Promise<TicketActionResponse> => {
  const response = await Axios.post<TicketActionResponse>(
    `/admin/support-tickets/${id}/reply`,
    payload,
  );
  return response.data;
};
