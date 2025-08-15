import { useQuery } from "@tanstack/react-query";
import type { Ticket } from "../constants/types";
import { fetchTickets } from "../service/api";

export const useTicketsQuery = () => {
  return useQuery<Ticket[], Error>({
    queryKey: ["tickets"],
    queryFn: fetchTickets,
  });
};
