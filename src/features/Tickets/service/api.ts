import {
  postTicketUrl,
  deleteTicketsUrl,
  patchTicketsUrl,
  getTicketsUrl,
} from "@/constants/apiUrls";
import type { FormValues, Ticket } from "../constants/types";
import { http } from "@/services/http";

// fetch all tickets
export const fetchTickets = async (): Promise<Ticket[]> => {
  return await http.get(getTicketsUrl);
};

// delete a ticket with id
export const deleteTicket = async (id: string): Promise<Ticket> => {
  return await http.delete(deleteTicketsUrl(id));
};

// edit a ticket with id
export const editTicket = async ({
  data,
  id,
}: {
  data: FormValues;
  id: string;
}): Promise<Ticket> => {
  return await http.patch(patchTicketsUrl(id), data);
};

// create ticket
export const createTicket = async (data: FormValues): Promise<Ticket> => {
  return await http.post(postTicketUrl, data);
};
